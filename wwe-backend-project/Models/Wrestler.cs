namespace wwe_backend_project.Models;

public class Wrestler
{
    public Guid Id { get; set; }
    public string Name { get; set; } = "";
    public string Biography { get; set; } = "";
    public string? SignatureMoves { get; set; }
    public string? ImagePath { get; set; }
    
    // Foreign key to User
    public Guid UserId { get; set; }
    
    // Navigation property
    public User User { get; set; } = null!;
}