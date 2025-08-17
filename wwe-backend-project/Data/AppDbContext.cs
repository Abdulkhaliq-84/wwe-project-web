using Microsoft.EntityFrameworkCore;
using wwe_backend_project.Models;

namespace wwe_backend_project.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<Wrestler> Wrestlers => Set<Wrestler>();
    public DbSet<User> Users => Set<User>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Configure User-Wrestler relationship
        modelBuilder.Entity<Wrestler>()
            .HasOne(w => w.User)
            .WithMany(u => u.Wrestlers)
            .HasForeignKey(w => w.UserId)
            .OnDelete(DeleteBehavior.Cascade); // When user is deleted, delete their wrestlers too

        // Configure indexes for better performance
        modelBuilder.Entity<Wrestler>()
            .HasIndex(w => w.UserId);

        modelBuilder.Entity<User>()
            .HasIndex(u => u.Email)
            .IsUnique(); // Ensure email uniqueness
    }
}