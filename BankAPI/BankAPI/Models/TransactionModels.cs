namespace BankAPI.Models
{
    public class TransactionRequest
    {
        public string AccountNumber { get; set; }
        public decimal Amount { get; set; }
    }

    public class TransactionResponse
    {
        public bool Success { get; set; }
        public string Message { get; set; }
        public decimal NewBalance { get; set; }
    }
}
