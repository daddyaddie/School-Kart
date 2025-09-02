import React, { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { useSchools } from '../contexts/SchoolContext';

type FormInputs = {
  name: string;
  address: string;
  city: string;
  state: string;
  contact: string;
  email_id: string;
  image: FileList;
};

const AddSchool: React.FC = () => {
  const { addSchool } = useSchools();
  const { register, handleSubmit, formState: { errors }, reset, watch } = useForm<FormInputs>();
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  
  const imageFile = watch('image');

  React.useEffect(() => {
    if (imageFile && imageFile.length > 0) {
      const file = imageFile[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
    }
  }, [imageFile]);

  const onSubmit: SubmitHandler<FormInputs> = (data) => {
    setIsSubmitting(true);
    setSubmitSuccess(false);

    const imageFile = data.image[0];
    const reader = new FileReader();
    reader.onload = () => {
      const newSchool = {
        name: data.name,
        address: data.address,
        city: data.city,
        state: data.state,
        contact: data.contact,
        email_id: data.email_id,
        image: reader.result as string,
      };
      addSchool(newSchool);
      setIsSubmitting(false);
      setSubmitSuccess(true);
      reset();
      setImagePreview(null);

      setTimeout(() => setSubmitSuccess(false), 3000);
    };
    reader.onerror = () => {
      console.error("Failed to read file");
      setIsSubmitting(false);
    };
    reader.readAsDataURL(imageFile);
  };

  const inputClass = "block w-full px-4 py-2 mt-2 text-gray-100 bg-gray-800 border border-gray-600 rounded-md focus:border-accent-teal focus:ring-accent-teal focus:ring-opacity-40 focus:outline-none focus:ring";
  const errorClass = "text-red-500 text-sm mt-1";

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="bg-gray-900 border border-gray-800 p-8 rounded-2xl shadow-2xl shadow-black/30">
        <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-accent-teal to-accent-green mb-2 tracking-tight">Add a New School</h1>
        <p className="text-gray-400 mb-8">Fill in the details to add a school to the directory.</p>
        
        {submitSuccess && (
          <div className="bg-teal-900/50 border border-accent-teal text-accent-teal px-4 py-3 rounded-md relative mb-6" role="alert">
            <strong className="font-bold">Success!</strong>
            <span className="block sm:inline"> The school has been added to the directory.</span>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="text-gray-300 font-medium">School Name</label>
              <input id="name" type="text" {...register('name', { required: 'School name is required' })} className={inputClass} />
              {errors.name && <p className={errorClass}>{errors.name.message}</p>}
            </div>
            <div>
              <label htmlFor="email_id" className="text-gray-300 font-medium">Email Address</label>
              <input id="email_id" type="email" {...register('email_id', { required: 'Email is required', pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' } })} className={inputClass} />
              {errors.email_id && <p className={errorClass}>{errors.email_id.message}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="address" className="text-gray-300 font-medium">Address</label>
            <input id="address" type="text" {...register('address', { required: 'Address is required' })} className={inputClass} />
            {errors.address && <p className={errorClass}>{errors.address.message}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <label htmlFor="city" className="text-gray-300 font-medium">City</label>
              <input id="city" type="text" {...register('city', { required: 'City is required' })} className={inputClass} />
              {errors.city && <p className={errorClass}>{errors.city.message}</p>}
            </div>
            <div>
              <label htmlFor="state" className="text-gray-300 font-medium">State</label>
              <input id="state" type="text" {...register('state', { required: 'State is required' })} className={inputClass} />
              {errors.state && <p className={errorClass}>{errors.state.message}</p>}
            </div>
            <div>
              <label htmlFor="contact" className="text-gray-300 font-medium">Contact Number</label>
              <input id="contact" type="text" {...register('contact', { required: 'Contact number is required', pattern: { value: /^[0-9-()+ ]+$/, message: 'Invalid phone number' } })} className={inputClass} />
              {errors.contact && <p className={errorClass}>{errors.contact.message}</p>}
            </div>
          </div>
          
          <div>
            <label className="block text-gray-300 font-medium">School Image</label>
            <div className="mt-2 flex items-center gap-6">
              <div className="flex-shrink-0 w-24 h-24 bg-gray-800 border border-gray-700 rounded-lg flex items-center justify-center overflow-hidden">
                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <svg className="h-12 w-12 text-gray-500" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 4v.01M28 8l-6 6h-6a4 4 0 00-4 4v16a4 4 0 004 4h24a4 4 0 004-4V12a4 4 0 00-4-4h-4l-6-6z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
              <label htmlFor="image-upload" className="cursor-pointer bg-gray-700 py-2 px-3 border border-gray-600 rounded-md shadow-sm text-sm leading-4 font-medium text-gray-300 hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-accent-teal">
                <span>Upload a file</span>
                <input id="image-upload" type="file" {...register('image', { required: 'School image is required' })} className="sr-only" accept="image/*" />
              </label>
            </div>
             {errors.image && <p className={errorClass}>{errors.image.message}</p>}
          </div>

          <div className="flex justify-end pt-4">
            <button type="submit" disabled={isSubmitting} className="px-8 py-3 leading-5 text-black font-bold transition-colors duration-300 transform bg-gradient-to-r from-accent-teal to-accent-green rounded-md hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-accent-teal disabled:opacity-50 disabled:cursor-not-allowed">
              {isSubmitting ? 'Submitting...' : 'Add School'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddSchool;