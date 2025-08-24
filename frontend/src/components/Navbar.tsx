


export default function Navbar() {


  return (
    <>
     <nav className="navbar p-3 navbar-expand-lg bg-primary">
      <div className="container-fluid  mx-5 px-5">
        <a className="navbar-brand text-white fw-medium" href="#">Learning to Code with Matthew</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
          <div className="navbar-nav ms-auto">
            <a className="nav-link active  text-white" aria-current="page" href="#">Home</a>
            <a className="nav-link  text-white" href="#">Features</a>
            <a className="nav-link  text-white" href="#">Pricing</a>
            
          </div>
        </div>
      </div>
    </nav>
    </>
  )
}
