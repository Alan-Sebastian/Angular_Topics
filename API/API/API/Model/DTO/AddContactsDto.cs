namespace API.Model.DTO
{
    public class AddContactsDto
    {
        //public Guid Id { get; set; }

        public required string Name { get; set; }

        public string? Email { get; set; }

        public required string PhoneNumber { get; set; }

        public bool favourites { get; set; }
    }
}
