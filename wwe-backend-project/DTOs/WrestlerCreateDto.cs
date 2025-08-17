using Microsoft.AspNetCore.Http;

namespace wwe_backend_project.DTOs;

public class WrestlerCreateDto
{
    public string Name { get; set; } = "";
    public string Biography { get; set; } = "";
    public string? SignatureMoves { get; set; }
    public IFormFile? Image { get; set; }
    // UserId is now obtained from JWT token, not from form data
}