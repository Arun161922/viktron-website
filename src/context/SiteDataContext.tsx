import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { companyConfig } from '../config/company';
import { defaultServices } from '../data/services';
import { defaultProjects } from '../data/portfolio';
import type { CompanySettings, PortfolioProject, ServiceItem } from '../types/site';

interface SiteDataContextValue {
  company: CompanySettings;
  services: ServiceItem[];
  projects: PortfolioProject[];
  apiAvailable: boolean;
  refreshSiteData: () => Promise<void>;
}

const SiteDataContext = createContext<SiteDataContextValue>({
  company: companyConfig,
  services: defaultServices,
  projects: defaultProjects,
  apiAvailable: false,
  refreshSiteData: async () => {},
});

export function SiteDataProvider({ children }: { children: React.ReactNode }) {
  const [company, setCompany] = useState<CompanySettings>(companyConfig);
  const [services, setServices] = useState<ServiceItem[]>(defaultServices);
  const [projects, setProjects] = useState<PortfolioProject[]>(defaultProjects);
  const [apiAvailable, setApiAvailable] = useState(false);

  const refreshSiteData = useCallback(async () => {
    try {
      const response = await fetch('/api/site-data', {
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) return;
      const data = (await response.json()) as {
        settings?: Partial<CompanySettings> & {
          contact?: Partial<CompanySettings['contact']>;
          social?: Partial<CompanySettings['social']>;
        };
        services?: ServiceItem[];
        projects?: PortfolioProject[];
      };

      setApiAvailable(true);

      if (data.settings) {
        setCompany((prev) => ({
          ...prev,
          ...data.settings,
          logo: { ...prev.logo, ...(data.settings?.logo ?? {}) },
          contact: { ...prev.contact, ...(data.settings?.contact ?? {}) },
          social: { ...prev.social, ...(data.settings?.social ?? {}) },
        }));
      }

      if (Array.isArray(data.services) && data.services.length > 0) {
        setServices(data.services);
      }

      if (Array.isArray(data.projects) && data.projects.length > 0) {
        setProjects(data.projects);
      }
    } catch {
      // Static-only or preview mode: keep centralized defaults quietly
      setApiAvailable(false);
    }
  }, []);

  useEffect(() => {
    void refreshSiteData();
  }, [refreshSiteData]);

  return (
    <SiteDataContext.Provider
      value={{ company, services, projects, apiAvailable, refreshSiteData }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  return useContext(SiteDataContext);
}

