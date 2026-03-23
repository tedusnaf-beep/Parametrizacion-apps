sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onThePlazosList.iSeeThisPage();
            Then.onThePlazosList.onFilterBar().iCheckFilterField("Tipo_suministro");
            Then.onThePlazosList.onFilterBar().iCheckFilterField("Importe");
            Then.onThePlazosList.onFilterBar().iCheckFilterField("Dias");
            Then.onThePlazosList.onTable().iCheckColumns(3, {"Tipo_suministro":{"header":"Tipo de Suministro"},"Importe":{"header":"Importe"},"Dias":{"header":"Días"}});

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onThePlazosList.onFilterBar().iExecuteSearch();
            
            Then.onThePlazosList.onTable().iCheckRows();

            When.onThePlazosList.onTable().iPressRow(0);
            Then.onThePlazosObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});