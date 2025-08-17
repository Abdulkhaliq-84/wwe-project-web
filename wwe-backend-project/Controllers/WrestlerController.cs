using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using wwe_backend_project.Data;
using wwe_backend_project.DTOs;
using wwe_backend_project.Extensions;
using wwe_backend_project.Models;

namespace wwe_backend_project.Controllers;

[ApiController]
[Route("api/[controller]")]
public class WrestlersController(AppDbContext db, IWebHostEnvironment env) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IEnumerable<WrestlerResponseDto>>> GetAll()
    {
        var wrestlers = await db.Wrestlers
            .Include(w => w.User)
            .AsNoTracking()
            .ToListAsync();

        var response = wrestlers.Select(w => new WrestlerResponseDto
        {
            Id = w.Id,
            Name = w.Name,
            Biography = w.Biography,
            SignatureMoves = w.SignatureMoves,
            ImagePath = w.ImagePath,
            UserId = w.UserId,
            User = w.User != null ? new UserBasicDto
            {
                Id = w.User.Id,
                FirstName = w.User.FirstName,
                LastName = w.User.LastName,
                Email = w.User.Email
            } : null
        });

        return Ok(response);
    }

    [HttpGet("{id:guid}")]
    public async Task<ActionResult<WrestlerResponseDto>> GetById(Guid id)
    {
        var wrestler = await db.Wrestlers
            .Include(w => w.User)
            .FirstOrDefaultAsync(w => w.Id == id);
        
        if (wrestler is null)
            return NotFound();

        var response = new WrestlerResponseDto
        {
            Id = wrestler.Id,
            Name = wrestler.Name,
            Biography = wrestler.Biography,
            SignatureMoves = wrestler.SignatureMoves,
            ImagePath = wrestler.ImagePath,
            UserId = wrestler.UserId,
            User = wrestler.User != null ? new UserBasicDto
            {
                Id = wrestler.User.Id,
                FirstName = wrestler.User.FirstName,
                LastName = wrestler.User.LastName,
                Email = wrestler.User.Email
            } : null
        };

        return Ok(response);
    }

    [HttpGet("user/{userId:guid}")]
    public async Task<ActionResult<IEnumerable<WrestlerResponseDto>>> GetByUserId(Guid userId)
    {
        var wrestlers = await db.Wrestlers
            .Include(w => w.User)
            .Where(w => w.UserId == userId)
            .AsNoTracking()
            .ToListAsync();

        var response = wrestlers.Select(w => new WrestlerResponseDto
        {
            Id = w.Id,
            Name = w.Name,
            Biography = w.Biography,
            SignatureMoves = w.SignatureMoves,
            ImagePath = w.ImagePath,
            UserId = w.UserId,
            User = w.User != null ? new UserBasicDto
            {
                Id = w.User.Id,
                FirstName = w.User.FirstName,
                LastName = w.User.LastName,
                Email = w.User.Email
            } : null
        });
        
        return Ok(response);
    }

    [HttpGet("my-wrestlers")]
    [Authorize] // Get current user's wrestlers
    public async Task<ActionResult<IEnumerable<WrestlerResponseDto>>> GetMyWrestlers()
    {
        var currentUserId = this.GetCurrentUserId();
        if (currentUserId == null)
        {
            return Unauthorized("Invalid token or user not authenticated.");
        }

        var wrestlers = await db.Wrestlers
            .Include(w => w.User)
            .Where(w => w.UserId == currentUserId)
            .AsNoTracking()
            .ToListAsync();

        var response = wrestlers.Select(w => new WrestlerResponseDto
        {
            Id = w.Id,
            Name = w.Name,
            Biography = w.Biography,
            SignatureMoves = w.SignatureMoves,
            ImagePath = w.ImagePath,
            UserId = w.UserId,
            User = w.User != null ? new UserBasicDto
            {
                Id = w.User.Id,
                FirstName = w.User.FirstName,
                LastName = w.User.LastName,
                Email = w.User.Email
            } : null
        });
        
        return Ok(response);
    }

    [HttpPost]
    [RequestSizeLimit(10_000_000)]
    [Authorize] // Require authentication
    public async Task<ActionResult<Wrestler>> Create([FromForm] WrestlerCreateDto dto)
    {
        string? imagePath = null;

        if (dto.Image is not null && dto.Image.Length > 0)
        {
            var wwwroot = Path.Combine(env.ContentRootPath, "wwwroot");
            var imagesDir = Path.Combine(wwwroot, "images");
            Directory.CreateDirectory(imagesDir);

            var fileName = $"{Guid.NewGuid()}{Path.GetExtension(dto.Image.FileName)}";
            var fullPath = Path.Combine(imagesDir, fileName);

            await using var stream = System.IO.File.Create(fullPath);
            await dto.Image.CopyToAsync(stream);

            imagePath = $"/images/{fileName}";
        }

        // Get the current user ID from the JWT token
        var currentUserId = this.GetCurrentUserId();
        if (currentUserId == null)
        {
            return Unauthorized("Invalid token or user not authenticated.");
        }

        // Use the current user's ID instead of the DTO's UserId for security
        var entity = new Wrestler
        {
            Id = Guid.NewGuid(),
            Name = dto.Name,
            Biography = dto.Biography,
            SignatureMoves = dto.SignatureMoves,
            ImagePath = imagePath,
            UserId = currentUserId.Value
        };

        db.Wrestlers.Add(entity);
        await db.SaveChangesAsync();

        return CreatedAtAction(nameof(GetById), new { id = entity.Id }, entity);
    }

    [HttpDelete("{id:guid}")]
    [Authorize] // Require authentication
    public async Task<IActionResult> Delete(Guid id)
    {
        var currentUserId = this.GetCurrentUserId();
        if (currentUserId == null)
        {
            return Unauthorized("Invalid token or user not authenticated.");
        }

        var wrestler = await db.Wrestlers.FindAsync(id);
        
        if (wrestler is null)
        {
            return NotFound();
        }

        // Check if the wrestler belongs to the current user
        if (wrestler.UserId != currentUserId)
        {
            return Forbid("You can only delete your own wrestlers.");
        }

        // Delete associated image file if it exists
        if (!string.IsNullOrEmpty(wrestler.ImagePath))
        {
            var wwwroot = Path.Combine(env.ContentRootPath, "wwwroot");
            var imagePath = Path.Combine(wwwroot, wrestler.ImagePath.TrimStart('/'));
            
            if (System.IO.File.Exists(imagePath))
            {
                try
                {
                    System.IO.File.Delete(imagePath);
                }
                catch (Exception ex)
                {
                    // Log the error but don't fail the deletion
                    Console.WriteLine($"Failed to delete image file: {ex.Message}");
                }
            }
        }

        db.Wrestlers.Remove(wrestler);
        await db.SaveChangesAsync();

        return NoContent();
    }

    [HttpDelete]
    [Authorize] // Require authentication
    public async Task<IActionResult> Delete([FromBody] WrestlerDeleteDto dto)
    {
        return await Delete(dto.Id);
    }
}