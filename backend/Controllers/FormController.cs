using Microsoft.AspNetCore.Mvc;
using backend.Models;
using backend.Repository;

namespace backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class FormController : ControllerBase
    {
        private readonly FormRepository _formRepository;

        // ✅ Inject repository
        public FormController(FormRepository formRepository)
        {
            _formRepository = formRepository;
        }

        // ✅ POST: api/form
        [HttpPost]
        public async Task<IActionResult> SubmitForm([FromBody] FormData formData)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var id = await _formRepository.InsertFormData(formData);
            formData.Id = id; // set the ID returned from SQL
            return Ok(formData);
        }

        // ✅ GET: api/form
        [HttpGet]
        public async Task<IActionResult> GetForms()
        {
            var data = await _formRepository.GetAllFormData();
            return Ok(data);
        }
    }
}
