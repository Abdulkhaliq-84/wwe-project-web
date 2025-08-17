namespace wwe_backend_project.DTOs;

public class WrestlerResponseDto
{
    public Guid Id { get; set; }
    public string Name { get; set; } = "";
    public string Biography { get; set; } = "";
    public string? SignatureMoves { get; set; }
    public string? ImagePath { get; set; }
    public Guid UserId { get; set; }
    public UserBasicDto? User { get; set; }
}

public class UserBasicDto
{
    public Guid Id { get; set; }
    public string FirstName { get; set; } = "";
    public string LastName { get; set; } = "";
    public string Email { get; set; } = "";
}
