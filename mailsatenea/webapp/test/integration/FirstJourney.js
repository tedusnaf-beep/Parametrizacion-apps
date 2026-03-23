sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onTheMailsAteneaList.iSeeThisPage();
            Then.onTheMailsAteneaList.onFilterBar().iCheckFilterField("Tipo");
            Then.onTheMailsAteneaList.onFilterBar().iCheckFilterField("Asunto");
            Then.onTheMailsAteneaList.onFilterBar().iCheckFilterField("Cuerpo");
            Then.onTheMailsAteneaList.onTable().iCheckColumns(3, {"Tipo":{"header":"Tipo"},"Asunto":{"header":"Asunto"},"Cuerpo":{"header":"Cuerpo"}});

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onTheMailsAteneaList.onFilterBar().iExecuteSearch();
            
            Then.onTheMailsAteneaList.onTable().iCheckRows();

            When.onTheMailsAteneaList.onTable().iPressRow(0);
            Then.onTheMailsAteneaObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});