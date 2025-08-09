using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

using API.Model.DTO;

using API.Data;
using API.Model.Domain;
using AutoMapper;

namespace API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ContactController : ControllerBase
    {

        private readonly ApplicationDbContext applicationDbContext;

        private readonly IMapper _mapper;
        public ContactController(ApplicationDbContext applicationDbContext,IMapper mapper) {


            this.applicationDbContext = applicationDbContext;   
           this._mapper = mapper;
        
        }  

        [HttpGet]

        public IActionResult getAllContacts()
        {
           IEnumerable<Contact> contacts=applicationDbContext.Contacts.ToList();

            if (contacts != null)
            {
                return Ok(contacts);

            }
            else
            {
                return NotFound("No contacts found.");

            }
        }


        [HttpPost]
        public IActionResult createContact(AddContactsDto createRequest)
        {
            var contactDetails=_mapper.Map<Contact>(createRequest);
              
                 contactDetails.Id = Guid.NewGuid();

            applicationDbContext.Contacts.Add(contactDetails);

            applicationDbContext.SaveChanges();

            return Ok("success");

        }









    }
}
