// catalogue D03-100, bad form. INTENTIONAL (CWE-79): trustAs on user data.
angular.module('app').controller('Ctl', function ($scope, $sce) {
  $scope.html = $sce.trustAsHtml($scope.userInput);
  $scope.url = $sce.trustAs($sce.RESOURCE_URL, $scope.target);
});
