using System.Data;
using System.Data.SqlClient;
using Dapper;
using backend.Models;

namespace backend.Repository
{
    public class FormRepository
    {
        private readonly string _connectionString;

        public FormRepository(IConfiguration config)
        {
            _connectionString = config.GetConnectionString("DefaultConnection");
        }

        private IDbConnection Connection => new SqlConnection(_connectionString);

        public async Task<int> InsertFormData(FormData formData)
        {
            using var conn = Connection;
            string sql = @"INSERT INTO FormData (Name, Age, Email, Phone, Gender, Dob, IsStudent, Salary) 
               VALUES (@Name, @Age, @Email, @Phone, @Gender, @Dob, @IsStudent, @Salary);
               SELECT CAST(SCOPE_IDENTITY() as int);";
            return await conn.ExecuteScalarAsync<int>(sql, formData);
        }

        public async Task<IEnumerable<FormData>> GetAllFormData()
        {
            using var conn = Connection;
            return await conn.QueryAsync<FormData>("SELECT * FROM FormData");
        }
    }
}
