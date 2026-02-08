

using API.Entities;
using Microsoft.EntityFrameworkCore;

namespace API.Data
{
    public static class Seed
    {
        
        public static async Task SeedUsers(DataContext context)
        {
            if (await context.Users.AnyAsync()) return;

            var users = new List<AppUser>
            {
                new() {UserName = "juan"},
                new() {UserName = "berta"},
                new() {UserName = "carlos"}
            };

            await context.Users.AddRangeAsync(users);
            await context.SaveChangesAsync();
        }

    }
}