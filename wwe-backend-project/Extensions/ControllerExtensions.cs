using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace wwe_backend_project.Extensions;

public static class ControllerExtensions
{
    public static Guid? GetCurrentUserId(this ControllerBase controller)
    {
        var userIdClaim = controller.User.FindFirst("userId")?.Value 
                         ?? controller.User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        
        if (userIdClaim != null && Guid.TryParse(userIdClaim, out var userId))
        {
            return userId;
        }

        return null;
    }

    public static string? GetCurrentUserEmail(this ControllerBase controller)
    {
        return controller.User.FindFirst(ClaimTypes.Email)?.Value;
    }

    public static bool IsUserAuthenticated(this ControllerBase controller)
    {
        return controller.User.Identity?.IsAuthenticated == true;
    }
}
