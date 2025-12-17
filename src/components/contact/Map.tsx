import React from 'react'

const Map = () => {
  return (
    <div>
        <div className="container my-5">
        <div className="mt-5">
          <h3 className="fw-bold mb-3">Find Us on the Map</h3>

          <div className="rounded shadow-sm overflow-hidden">
            <iframe
              title="map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3910.413869568298!2d77.5946!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzE4LjAiTiA3N8KwMzUnNDAuNiJF!5e0!3m2!1sen!2sin!4v1700000000000"
              width="100%"
              height="380"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
            ></iframe>
          </div>
        </div>
        </div>
    </div>
  )
}

export default React.memo(Map)