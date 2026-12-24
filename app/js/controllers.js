
/* Controller created by prafull.kherde on 25-03-2017.
 * For MyWeatherApp 
 */
 
(function () {
'use strict';

angular.module('myWeatherApp.controllers', [])

  // Controller for "my weather map" api data search
  .controller('myWeatherCtrl',
    ['$scope','myWeatherMapService','exampleLocationsGVar','ISO3166',
      function($scope,myWeatherMapService,exampleLocationsGVar,ISO3166) {

    $scope.message = '';
    $scope.hasState = '';
    $scope.loading = false;
    $scope.error = false;

    // Expose example locations to $scope
    $scope.exampleLocationsGVar = exampleLocationsGVar;    
    $scope.iconBaseUrl = 'https://openweathermap.org/img/w/';

    function loadForecast(location) {
      $scope.loading = true;
      $scope.error = false;
      var forecast = myWeatherMapService.queryForecastDaily({ location: location });
      forecast.$promise.then(function() {
        $scope.forecast = forecast;
      }, function() {
        $scope.forecast = null;
        $scope.error = true;
        $scope.message = 'Unable to load the forecast. Please try again.';
      }).finally(function() {
        $scope.loading = false;
      });
    }

    // On initialization load data for the first example entry.
    loadForecast(exampleLocationsGVar[0]);

    // Get forecast data for location as given in $scope.location
    $scope.getForecastByLocation = function() {

      $scope.location = ($scope.location || '').trim();
      if (!$scope.location) {
        $scope.hasState = 'has-warning';
        $scope.message = 'Please provide a city';
        $scope.error = false;
        return;
      }

      $scope.hasState = 'has-success';
      loadForecast($scope.location);
    };

    // Set $scope.location and execute search on API
    $scope.setLocation = function(loc) {
      $scope.location = loc;
      $scope.getForecastByLocation();
    };

    // Get icon image url
    $scope.getIconImageUrl = function(iconName) {
      return (iconName ? $scope.iconBaseUrl + iconName + '.png' : '');
    };

  }])
  
  })();
