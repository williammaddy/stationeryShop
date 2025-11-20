export default function Footer(){
    return(
        <>
         <footer className="footer text-light text-center py-4 mt-5">
        <div className="container">
          <p className="mb-1">
            © {new Date().getFullYear()} My Stationery Store. All rights
            reserved.
          </p>
          <div>
            <a href="#facebook" className="text-light mx-2">
              <i className="bi bi-facebook"></i>
            </a>
            <a href="#twitter" className="text-light mx-2">
              <i className="bi bi-twitter"></i>
            </a>
            <a href="#instagram" className="text-light mx-2">
              <i className="bi bi-instagram"></i>
            </a>
          </div>
        </div>
      </footer>
        </>
    )
}