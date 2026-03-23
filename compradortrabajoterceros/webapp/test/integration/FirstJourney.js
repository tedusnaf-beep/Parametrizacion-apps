sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onTheCompradorTrabajoTercerosList.iSeeThisPage();
            Then.onTheCompradorTrabajoTercerosList.onFilterBar().iCheckFilterField("CORREO");
            Then.onTheCompradorTrabajoTercerosList.onFilterBar().iCheckFilterField("USUARIO");
            Then.onTheCompradorTrabajoTercerosList.onFilterBar().iCheckFilterField("Tipo_trabajo_terceros");
            Then.onTheCompradorTrabajoTercerosList.onTable().iCheckColumns(3, {"CORREO":{"header":"Correo"},"USUARIO":{"header":"Usuario"},"Tipo_trabajo_terceros":{"header":"Tipo Trabajo Terceros"}});

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onTheCompradorTrabajoTercerosList.onFilterBar().iExecuteSearch();
            
            Then.onTheCompradorTrabajoTercerosList.onTable().iCheckRows();

            When.onTheCompradorTrabajoTercerosList.onTable().iPressRow(0);
            Then.onTheCompradorTrabajoTercerosObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});