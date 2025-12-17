import React from 'react'

const Banner = () => {
  return (
    <>
        <div id="carouselExampleCaptions" className="carousel slide carousel-fade my-5" data-bs-ride="carousel">
            <div className="carousel-indicators">
                <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2"></button>
                <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3"></button>
                <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="3" aria-label="Slide 4"></button>
                <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="4" aria-label="Slide 5"></button>
                <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="5" aria-label="Slide 6"></button>
            </div>
            <div className="carousel-inner">
                <div className="carousel-item active">
                <img src="https://static.vecteezy.com/system/resources/previews/021/916/224/non_2x/promo-banner-with-stack-of-books-globe-inkwell-quill-plant-lantern-ebook-world-book-day-bookstore-bookshop-library-book-lover-bibliophile-education-for-poster-cover-advertising-vector.jpg" style={{height:"80vh", objectFit: "cover"}} className="d-block w-100" alt="..." />
                <div className="carousel-caption d-none d-md-block">
                    <h5 className='fw-bold'>BOOKS</h5>
                    <p className='fw-bold'>Because Every Book Deserves the Perfect Place.</p>
                </div>
                </div>
                <div className="carousel-item">
                <img src="https://images.unsplash.com/photo-1569728723358-d1a317aa7fba?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Ym9vayUyMHN0b3JlfGVufDB8fDB8fHww" style={{height:"80vh", objectFit: "cover"}} className="d-block w-100" alt="..." />
                <div className="carousel-caption d-none d-md-block">
                    <h5 className='text-dark fw-bold'>BOOKS</h5>
                    <p className='text-dark fw-bold'>Organize Stories. Manage Knowledge. Inspire Readers.</p>
                </div>
                </div>
                <div className="carousel-item">
                <img src="https://img.freepik.com/premium-vector/banner-with-books-concept-bookstore-bookshop-advertising-template-mock-up-useful-hobby-love-literature-reading-cartoon-flat-vector-illustration-isolated-pink-background_1002658-558.jpg?w=1480" style={{height:"80vh", objectFit: "cover"}} className="d-block w-100" alt="..." />
                <div className="carousel-caption d-none d-md-block">
                    <h5 className='text-dark fw-bold'>BOOKS</h5>
                    <p className='text-dark fw-bold'>Let Your Bookstore Run Like Magic.</p>
                </div>
                </div>
                <div className="carousel-item">
                <img src="https://img.freepik.com/free-psd/reading-concept-banner-template_23-2148577864.jpg?w=1060&t=st=1713239396~exp=1713239996~hmac=1ee0bf60cffee8a18ae891bc75836b68a03c019c1cec5f8b7ba2152e0f8aebbf" style={{height:"80vh", objectFit: "cover"}} className="d-block w-100" alt="..." />
                <div className="carousel-caption d-none d-md-block">
                    <h5 className='text-dark fw-bold'>BOOKS</h5>
                    <p className='text-dark fw-bold'>Transform the Way You Manage Your Books.</p>
                </div>
                </div>
                <div className="carousel-item">
                <img src="https://img.freepik.com/free-psd/bookstore-ad-banner-template_23-2148680420.jpg?w=2000&t=st=1701036889~exp=1701037489~hmac=288f23bf9f769843bf19b0263ad98a80278264dfcb6766ea7eacb0321d606b69" style={{height:"80vh", objectFit: "cover"}} className="d-block w-100" alt="..." />
                <div className="carousel-caption d-none d-md-block">
                    <h5 className='text-dark fw-bold'>BOOKS</h5>
                    <p className='text-dark fw-bold'>Empowering Bookstores to Inspire the World.</p>
                </div>
                </div>
                <div className="carousel-item">
                <img src="https://img.freepik.com/free-psd/reading-concept-banner-template_23-2148577866.jpg?w=740&t=st=1668219124~exp=1668219724~hmac=962ec10bc9943799bbb77762e9417bd968e34f7fd876ce0707a3f9f7e47c0bc6" style={{height:"80vh", objectFit: "cover"}} className="d-block w-100" alt="..." />
                <div className="carousel-caption d-none d-md-block">
                    <h5 className='text-dark fw-bold'>BOOKS</h5>
                    <p className='text-dark fw-bold'>Manage Every Book Like a Pro.</p>
                </div>
                </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>
        </div>
    </>
  )
}

export default React.memo(Banner)