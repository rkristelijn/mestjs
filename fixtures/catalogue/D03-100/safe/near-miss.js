// catalogue D03-100, safe form: $sce used only to read a flag, nothing trusted.
angular.module('app').controller('Ctl', function ($scope, $sce) {
  $scope.scAvailable = $sce.isEnabled();
  $scope.text = 'trustAs is not called here';
});
