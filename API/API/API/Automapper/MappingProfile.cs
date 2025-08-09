
using AutoMapper;

using API.Model.DTO;
using API.Model.Domain;

namespace API.Automapper
{
    public class MappingProfile:Profile
    {

        public MappingProfile() {

            CreateMap<AddContactsDto,Contact>();
        
        }


    }
}
