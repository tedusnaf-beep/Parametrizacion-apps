sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onTheEmailTemplatesList.iSeeThisPage();
            Then.onTheEmailTemplatesList.onFilterBar().iCheckFilterField("Tipo_notificacion");
            Then.onTheEmailTemplatesList.onFilterBar().iCheckFilterField("Asunto");
            Then.onTheEmailTemplatesList.onFilterBar().iCheckFilterField("Cuerpo");
            Then.onTheEmailTemplatesList.onTable().iCheckColumns(3, {"Tipo_notificacion":{"header":"Tipo de Notificación"},"Asunto":{"header":"Asunto"},"Cuerpo":{"header":"Cuerpo"}});

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onTheEmailTemplatesList.onFilterBar().iExecuteSearch();
            
            Then.onTheEmailTemplatesList.onTable().iCheckRows();

            When.onTheEmailTemplatesList.onTable().iPressRow(0);
            Then.onTheEmailTemplatesObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});