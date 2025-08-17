using System.Text.Json.Serialization;

namespace wwe_backend_project.Models;

public class User
{
    public Guid Id { get; set; }
    public string FirstName { get; set; } = "";
    public string LastName { get; set; } = "";
    public string Email { get; set; } = "";
    
    [JsonIgnore] // Don't include password in API responses
    public string Password { get; set; } = "";
    
    // Navigation property - one user can have many wrestlers
    [JsonIgnore] // Prevent circular reference
    public ICollection<Wrestler> Wrestlers { get; set; } = new List<Wrestler>();
}