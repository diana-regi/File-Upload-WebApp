namespace backend.Models
{
    public class FormData
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public int Age { get; set; }
        public string Email { get; set; }
        public string Phone { get; set; }
        public string Gender { get; set; }
        public DateTime Dob { get; set; } 
        public bool IsStudent { get; set; }
        public decimal Salary { get; set; }
    }
}
