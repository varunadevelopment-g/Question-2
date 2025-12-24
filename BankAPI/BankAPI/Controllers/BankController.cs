using BankAPI.Models;
using BankAPI.Services;
using Microsoft.AspNetCore.Mvc;

namespace BankAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BankController : ControllerBase
    {
        private static readonly BankService _bankService = new BankService();

        // GET api/bank/accounts
        [HttpGet("accounts")]
        public IActionResult GetAccounts()
        {
            var accounts = _bankService.GetAllAccounts();
            return Ok(accounts);
        }

        // GET api/bank/account/1001
        [HttpGet("account/{accountNumber}")]
        public IActionResult GetAccount(string accountNumber)
        {
            var account = _bankService.GetAccount(accountNumber);

            if (account == null)
            {
                return NotFound();
            }

            return Ok(account);
        }

        // POST api/bank/deposit
        [HttpPost("deposit")]
        public IActionResult Deposit([FromBody] TransactionRequest request)
        {
            if (request == null || string.IsNullOrEmpty(request.AccountNumber))
            {
                return BadRequest("Geçersiz istek");
            }

            var result = _bankService.Deposit(request.AccountNumber, request.Amount);

            if (!result.Success)
            {
                return BadRequest(result.Message);
            }

            return Ok(result);
        }

        // POST api/bank/withdraw
        [HttpPost("withdraw")]
        public IActionResult Withdraw([FromBody] TransactionRequest request)
        {
            if (request == null || string.IsNullOrEmpty(request.AccountNumber))
            {
                return BadRequest("Geçersiz istek");
            }

            var result = _bankService.Withdraw(request.AccountNumber, request.Amount);

            if (!result.Success)
            {
                return BadRequest(result.Message);
            }

            return Ok(result);
        }
    }
}
