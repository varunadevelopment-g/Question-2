// Bank Service - API calls using $http (AngularJS HttpClient)
(function() {
    'use strict';

    angular
        .module('bankApp')
        .factory('BankService', BankService);

    BankService.$inject = ['$http'];

    function BankService($http) {
        // API Base URL - Update this to your API URL
        var apiUrl = 'http://localhost:5062/api/bank';

        var service = {
            getAllAccounts: getAllAccounts,
            getAccount: getAccount,
            deposit: deposit,
            withdraw: withdraw
        };

        return service;

        // Get all accounts
        function getAllAccounts() {
            return $http.get(apiUrl + '/accounts')
                .then(function(response) {
                    return response.data;
                })
                .catch(function(error) {
                    console.error('Error getting accounts:', error);
                    throw error;
                });
        }

        // Get single account
        function getAccount(accountNumber) {
            return $http.get(apiUrl + '/account/' + accountNumber)
                .then(function(response) {
                    return response.data;
                })
                .catch(function(error) {
                    console.error('Error getting account:', error);
                    throw error;
                });
        }

        // Deposit money
        function deposit(accountNumber, amount) {
            var request = {
                accountNumber: accountNumber,
                amount: amount
            };

            return $http.post(apiUrl + '/deposit', request)
                .then(function(response) {
                    return response.data;
                })
                .catch(function(error) {
                    console.error('Error depositing money:', error);
                    throw error;
                });
        }

        // Withdraw money
        function withdraw(accountNumber, amount) {
            var request = {
                accountNumber: accountNumber,
                amount: amount
            };

            return $http.post(apiUrl + '/withdraw', request)
                .then(function(response) {
                    return response.data;
                })
                .catch(function(error) {
                    console.error('Error withdrawing money:', error);
                    throw error;
                });
        }
    }
})();
