// Bank Controller
(function() {
    'use strict';

    angular
        .module('bankApp')
        .controller('BankController', BankController);

    BankController.$inject = ['BankService', '$timeout'];

    function BankController(BankService, $timeout) {
        var vm = this;

        // Variables
        vm.accounts = [];
        vm.currentAccount = null;
        vm.selectedAccountNumber = '';
        vm.depositAmount = null;
        vm.withdrawAmount = null;
        vm.loading = false;
        vm.message = '';
        vm.messageType = '';

        // Functions
        vm.loadAllAccounts = loadAllAccounts;
        vm.loadAccountDetails = loadAccountDetails;
        vm.deposit = deposit;
        vm.withdraw = withdraw;

        // Initialize
        activate();

        function activate() {
            loadAllAccounts();
        }

        // Load all accounts
        function loadAllAccounts() {
            BankService.getAllAccounts()
                .then(function(data) {
                    vm.accounts = data;
                })
                .catch(function(error) {
                    showMessage('Hesaplar yüklenirken hata oluştu', 'alert-danger');
                });
        }

        // Load selected account details
        function loadAccountDetails() {
            if (!vm.selectedAccountNumber) {
                vm.currentAccount = null;
                return;
            }

            BankService.getAccount(vm.selectedAccountNumber)
                .then(function(data) {
                    vm.currentAccount = data;
                    vm.depositAmount = null;
                    vm.withdrawAmount = null;
                })
                .catch(function(error) {
                    showMessage('Hesap bilgileri yüklenirken hata oluştu', 'alert-danger');
                });
        }

        // Deposit money
        function deposit() {
            vm.loading = true;

            BankService.deposit(vm.selectedAccountNumber, vm.depositAmount)
                .then(function(response) {
                    showMessage(response.message, 'alert-success');
                    vm.currentAccount.balance = response.newBalance;
                    vm.depositAmount = null;
                    loadAllAccounts();
                })
                .catch(function(error) {
                    var errorMessage = error.data && error.data.message 
                        ? error.data.message 
                        : 'Para yatırma işlemi başarısız';
                    showMessage(errorMessage, 'alert-danger');
                })
                .finally(function() {
                    vm.loading = false;
                });
        }

        // Withdraw money
        function withdraw() {
            vm.loading = true;

            BankService.withdraw(vm.selectedAccountNumber, vm.withdrawAmount)
                .then(function(response) {
                    showMessage(response.message, 'alert-success');
                    vm.currentAccount.balance = response.newBalance;
                    vm.withdrawAmount = null;
                    loadAllAccounts();
                })
                .catch(function(error) {
                    var errorMessage = error.data && error.data.message 
                        ? error.data.message 
                        : 'Para çekme işlemi başarısız';
                    showMessage(errorMessage, 'alert-danger');
                })
                .finally(function() {
                    vm.loading = false;
                });
        }

        // Show message
        function showMessage(message, type) {
            vm.message = message;
            vm.messageType = type;

            $timeout(function() {
                vm.message = '';
                vm.messageType = '';
            }, 5000);
        }
    }
})();
