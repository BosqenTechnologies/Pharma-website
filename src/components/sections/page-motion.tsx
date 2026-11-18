/** Homepage layout hook; motion is coordinated by the shared SiteMotion boundary. */
export function PageMotion({ children }: { children: React.ReactNode }) {
  return <div className="homepage-motion">{children}</div>;
}
