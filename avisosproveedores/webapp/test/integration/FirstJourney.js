sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onTheAvisosProveedoresList.iSeeThisPage();
            Then.onTheAvisosProveedoresList.onFilterBar().iCheckFilterField("Tipo_suministro");
            Then.onTheAvisosProveedoresList.onFilterBar().iCheckFilterField("Importe");
            Then.onTheAvisosProveedoresList.onFilterBar().iCheckFilterField("Dias_aviso");
            Then.onTheAvisosProveedoresList.onFilterBar().iCheckFilterField("Dias_aviso_plazo");
            Then.onTheAvisosProveedoresList.onFilterBar().iCheckFilterField("Mail");
            Then.onTheAvisosProveedoresList.onTable().iCheckColumns(5, {"Tipo_suministro":{"header":"Tipo de Suministro"},"Importe":{"header":"Importe"},"Dias_aviso":{"header":"Días de Aviso"},"Dias_aviso_plazo":{"header":"Días de Aviso (Plazo)"},"Mail":{"header":"Mail"}});

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onTheAvisosProveedoresList.onFilterBar().iExecuteSearch();
            
            Then.onTheAvisosProveedoresList.onTable().iCheckRows();

            When.onTheAvisosProveedoresList.onTable().iPressRow(0);
            Then.onTheAvisosProveedoresObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});