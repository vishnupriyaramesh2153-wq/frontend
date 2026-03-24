// import { useState } from 'react';
// import { Link } from 'react-router-dom';

// const AuthForm = ({ title, fields, buttonText, buttonColor = "primary", onSubmit, footerText, footerLinkText, footerLinkTo }) => {
//     const [formData, setFormData] = useState({});
//     const [errors, setErrors] = useState({});

//     const handleChange = (id, value) => {
//         setFormData((prev) => ({ ...prev, [id]: value }));
//         setErrors((prev) => ({ ...prev, [id]: '' }));
//     };

//     const handleSubmit = (e) => {
//        e.preventDefault();   // ⭐ important

//     console.log("FormData:", formData);
//         let isValid = true;
//         let newErrors = {};

//         fields.forEach((field) => {
//             const val = (formData[field.id] || '').trim();
//             if (!val) {
//                 newErrors[field.id] = `${field.label} is required`;
//                 isValid = false;
//             } else if (field.type === 'email') {
//                 const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//                 if (!emailRegex.test(val)) {
//                     newErrors[field.id] = 'Invalid email format';
//                     isValid = false;
//                 }
//             } else if (field.type === 'password' && val.length < 6) {
//                 newErrors[field.id] = 'Password must be at least 6 characters';
//                 isValid = false;
//             }
//         });

//         setErrors(newErrors);

//         if (isValid) {
//             onSubmit(formData);
//         }
//     };

//     return (
//         <div className="card-box shadow-sm">
//             <h3 className="text-center mb-3">{title}</h3>

//             {fields.map((field) => (
//                 <div key={field.id}>
//                     <input
//                         type={field.type || 'text'}
//                         className="form-control mb-1"
//                         placeholder={field.label}
//                         value={formData[field.id] || ''}
//                         onChange={(e) => handleChange(field.id, e.target.value)}
//                     />
//                     <div className="error mb-2 text-danger" style={{ fontSize: '14px' }}>
//                         {errors[field.id]}
//                     </div>
//                 </div>
//             ))}

//             <button className={`btn btn-${buttonColor} w-100 mt-2`} onClick={handleSubmit}>
//                 {buttonText}
//             </button>

//             {footerText && (
//                 <p className="text-center mt-3">
//                     {footerText}{' '}
//                     <Link to={footerLinkTo} className="link text-primary text-decoration-none">
//                         {footerLinkText}
//                     </Link>
//                 </p>
//             )}
//         </div>
//     );
// };

// export default AuthForm;



import { useState } from 'react';
import { Link } from 'react-router-dom';

const AuthForm = ({ title, fields, buttonText, buttonColor = "primary", onSubmit, footerText, footerLinkText, footerLinkTo }) => {

  const [formData, setFormData] = useState({})
  const [errors, setErrors] = useState({})

  const handleChange = (id, value) => {
    setFormData((prev) => ({ ...prev, [id]: value }))
    setErrors((prev) => ({ ...prev, [id]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    console.log("FormData:", formData)   // ⭐ console check

    let isValid = true
    let newErrors = {}

    fields.forEach((field) => {
      const val = (formData[field.id] || '').trim()

      if (!val) {
        newErrors[field.id] = `${field.label} is required`
        isValid = false
      }
    })

    setErrors(newErrors)

    if (isValid) {
      onSubmit(formData);
    }
  }


  return (
    <div className="card-box shadow-sm">
      <h3 className="text-center mb-3">{title}</h3>

      <form onSubmit={handleSubmit}>   {/* ⭐ form added */}

        {fields.map((field) => (
          <div key={field.id}>
            <input
              type={field.type || "text"}
              className="form-control mb-1"
              placeholder={field.label}
              value={formData[field.id] || ""}
              onChange={(e) => handleChange(field.id, e.target.value)}
            />

            <div className="text-danger mb-2" style={{ fontSize: "14px" }}>
              {errors[field.id]}
            </div>
          </div>
        ))}

        <button
          type="submit"     // ⭐ important
          className={`btn btn-${buttonColor} w-100 mt-2`}
        >
          {buttonText}
        </button>

      </form>

      {footerText && (
        <p className="text-center mt-3">
          {footerText}{" "}
          <Link to={footerLinkTo} className="text-primary text-decoration-none">
            {footerLinkText}
          </Link>
        </p>
      )}

    </div>
  )

}

export default AuthForm
