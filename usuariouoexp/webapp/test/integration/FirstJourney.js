sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onTheUsuarioUOEXPList.iSeeThisPage();
            Then.onTheUsuarioUOEXPList.onFilterBar().iCheckFilterField("CORREO");
            Then.onTheUsuarioUOEXPList.onFilterBar().iCheckFilterField("DIRECCION_GENERAL");
            Then.onTheUsuarioUOEXPList.onTable().iCheckColumns(2, {"CORREO":{"header":"Correo"},"DIRECCION_GENERAL":{"header":"Dirección General"}});

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onTheUsuarioUOEXPList.onFilterBar().iExecuteSearch();
            
            Then.onTheUsuarioUOEXPList.onTable().iCheckRows();

            When.onTheUsuarioUOEXPList.onTable().iPressRow(0);
            Then.onTheUsuarioUOEXPObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});