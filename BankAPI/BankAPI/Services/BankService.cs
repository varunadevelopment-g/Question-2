using BankAPI.Models;

namespace BankAPI.Services
{
    public class BankService
    {
        private static List<BankAccount> _accounts = new List<BankAccount>
        {
            new BankAccount
            {
                Id = 1,
                AccountNumber = "1001",
                AccountHolder = "Ahmet Yılmaz",
                Balance = 5000.00m,
                CreatedDate = DateTime.Now
            },
            new BankAccount
            {
                Id = 2,
                AccountNumber = "1002",
                AccountHolder = "Ayşe Demir",
                Balance = 10000.00m,
                CreatedDate = DateTime.Now
            },
            new BankAccount
            {
                Id = 3,
                AccountNumber = "1003",
                AccountHolder = "Mehmet Kaya",
                Balance = 7500.00m,
                CreatedDate = DateTime.Now
            }
        };

        public List<BankAccount> GetAllAccounts()
        {
            return _accounts;
        }

        public BankAccount GetAccount(string accountNumber)
        {
            return _accounts.FirstOrDefault(a => a.AccountNumber == accountNumber);
        }

        public TransactionResponse Deposit(string accountNumber, decimal amount)
        {
            var account = GetAccount(accountNumber);

            if (account == null)
            {
                return new TransactionResponse
                {
                    Success = false,
                    Message = "Hesap bulunamadı",
                    NewBalance = 0
                };
            }
            account.Balance += amount;

            return new TransactionResponse
            {
                Success = true,
                Message = "Para yatırma işlemi başarılı",
                NewBalance = account.Balance
            };
        }

        public TransactionResponse Withdraw(string accountNumber, decimal amount)
        {
            var account = GetAccount(accountNumber);

            if (account == null)
            {
                return new TransactionResponse
                {
                    Success = false,
                    Message = "Hesap bulunamadı",
                    NewBalance = 0
                };
            }

            if (account.Balance < amount)
            {
                return new TransactionResponse
                {
                    Success = false,
                    Message = "Yetersiz bakiye",
                    NewBalance = account.Balance
                };
            }

            account.Balance -= amount;

            return new TransactionResponse
            {
                Success = true,
                Message = "Para çekme işlemi başarılı",
                NewBalance = account.Balance
            };
        }
    }
}
