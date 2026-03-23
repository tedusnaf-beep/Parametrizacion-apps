sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onTheAprobacionList.iSeeThisPage();
            Then.onTheAprobacionList.onFilterBar().iCheckFilterField("Importe_min");
            Then.onTheAprobacionList.onFilterBar().iCheckFilterField("Importe_max");
            Then.onTheAprobacionList.onFilterBar().iCheckFilterField("Udes_departamento");
            Then.onTheAprobacionList.onFilterBar().iCheckFilterField("Usuarios_atenea");
            Then.onTheAprobacionList.onTable().iCheckColumns(4, {"Importe_min":{"header":"Importe Mínimo"},"Importe_max":{"header":"Importe Máximo"},"Udes_departamento":{"header":"Unidades/Departamento"},"Usuarios_atenea":{"header":"Usuarios Atenea"}});

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onTheAprobacionList.onFilterBar().iExecuteSearch();
            
            Then.onTheAprobacionList.onTable().iCheckRows();

            When.onTheAprobacionList.onTable().iPressRow(0);
            Then.onTheAprobacionObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});