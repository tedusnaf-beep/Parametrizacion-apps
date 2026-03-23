sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onTheAvisosSOLPEDList.iSeeThisPage();
            Then.onTheAvisosSOLPEDList.onFilterBar().iCheckFilterField("Direccion");
            Then.onTheAvisosSOLPEDList.onFilterBar().iCheckFilterField("Dias_aviso");
            Then.onTheAvisosSOLPEDList.onTable().iCheckColumns(2, {"Direccion":{"header":"Dirección"},"Dias_aviso":{"header":"Días de Aviso"}});

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onTheAvisosSOLPEDList.onFilterBar().iExecuteSearch();
            
            Then.onTheAvisosSOLPEDList.onTable().iCheckRows();

            When.onTheAvisosSOLPEDList.onTable().iPressRow(0);
            Then.onTheAvisosSOLPEDObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});