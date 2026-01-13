// utils/leadSource.js

// Save UTM source & campaign from URL to localStorage (call this once)
export const saveLeadSource = () => {
  const urlParams = new URLSearchParams(window.location.search);
  const source = urlParams.get("utm_source");
  const campaign = urlParams.get("utm_campaign");

  if (source) localStorage.setItem("leadSource", source);
  if (campaign) localStorage.setItem("campaignName", campaign);
};

// Get the saved source & campaign when needed
export const getLeadSource = () => {
  return {
    source: localStorage.getItem("leadSource") || "Direct",
    campaign: localStorage.getItem("campaignName") || "Default",
  };
};

// Optional: clear lead source if you ever want to reset
export const clearLeadSource = () => {
  localStorage.removeItem("leadSource");
  localStorage.removeItem("campaignName");
};
