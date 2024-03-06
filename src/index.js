import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { NotificationProvider } from "./context/NotificationContext";
import { ClientProvider } from "./context/ClientContext";
import { ProjectProvider } from "./context/ProjectContext";
import { DocumentProvider } from "./context/DocumentContext";
import { PortfolioProvider } from "./context/PortfolioContext";
import { WorkbenchProvider } from "./context/WorkbenchContext";
import { FilterListProvider } from "./context/FiltersListContext";
import { TimesheetProvider } from "./context/TimesheetContext";
import { AuthProvider } from "./context/AuthProvider";
import { ContactProvider } from "./context/ContactContext";
import { ActivityProvider } from "./context/ActivityContext";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
    <AuthProvider>
      <FilterListProvider>
        <ClientProvider>
          <ContactProvider>
            <TimesheetProvider>
              <PortfolioProvider>
                <ProjectProvider>
                  <WorkbenchProvider>
                    <ActivityProvider>
                      <DocumentProvider>
                        <NotificationProvider>
                          <App />
                        </NotificationProvider>
                      </DocumentProvider>
                    </ActivityProvider>
                  </WorkbenchProvider>
                </ProjectProvider>
              </PortfolioProvider>
            </TimesheetProvider>
          </ContactProvider>
        </ClientProvider>
      </FilterListProvider>
    </AuthProvider>
  </BrowserRouter>
);
