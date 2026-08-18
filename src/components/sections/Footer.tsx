const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 px-4 border-t border-border">
      <div className="container-narrow text-center">
        <p className="text-sm text-muted-foreground">
          © {currentYear} Ishka Insaaf. 
        </p>
      </div>
    </footer>
  );
};

export default Footer;
