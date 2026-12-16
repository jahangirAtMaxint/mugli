export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div>
          Made with 0% magic and 100% Eckeltricity · <strong>Mugli</strong> ©{' '}
          {new Date().getFullYear()}
        </div>
        <div className="small">
          A just-for-fun fan parody. Not affiliated with any wizarding franchise, ministry, or owl.
          *Standard Fellytone rates apply.
        </div>
      </div>
    </footer>
  );
}
