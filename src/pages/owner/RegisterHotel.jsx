import { useState } from "react";

const RegisterHotel = () => {
  const [data, setData] = useState({
    hotelName: "",
    hotelAddress: "",
    hotelDescription: "",
    rating: "",
    price: "",
    amenities: [],
    image: null,
  });

  const [file, setFile] = useState(null);
  const [Preview, setPreview] = useState(null);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);

    setData({ ...data, image: selectedFile });

    if (selectedFile) {
      const imageUrl = URL.createObjectURL(selectedFile);
      setPreview(imageUrl);
    }
  };

  const handleSubmit= async (e) =>{
    e.preventDefault();
    const formData=new FormData();
    formData.append("hotelName",data.hotelName);
    formData.append("hotelAddress",data.hotelAddress);
    formData.append("rating",data.rating);
    formData.append("price",data.price);
    formData.append("amenities",data.amenities);
    formData.append("image",data.file);

    console.log(data);

    
  };



  return (
    <div className="py-10 flex flex-col justify-between bg-white">
      <form  onSubmit={handleSubmit} className="md:p-10 p-4 space-y-5 max-w-lg">
        {/* Image Upload */}
        <div>
          <p className="text-base font-medium">Hotel Image</p>
          {/* hotel img preview */}
          <div className="w-full my-4">
            {Preview && (
              <div className="mb-3 flex justify-center">
                <img
                  src={Preview}
                  alt=""
                  className="w-24 h-24 object-cover rounded shadow"
                />
              </div>
            )}

            {/*  file uploaded */}
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="
                    block w-full text-sm text-gray-500
                    file:rounded-full file:border-0 file:text-sm
                    file:font-semibold file:bg-blue-50 file:text-blue-700
                    hover:file:bg-blue-100 cursor-pointer
                  "
            />
          </div>
        </div>

        {/* Hotel Name */}
        <div className="flex flex-col gap-1 max-w-md">
          <label className="text-base font-medium">Hotel Name</label>
          <input
            name="hotelName"
            value={data.hotelName}
            onChange={handleChange}
            type="text"
            placeholder="Type here"
            className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
            required
          />
        </div>

        {/* Hotel Address */}
        <div className="flex flex-col gap-1 max-w-md">
          <label className="text-base font-medium">Hotel Address</label>
          <textarea
            name="hotelAddress"
            value={data.hotelAddress}
            onChange={handleChange}
            rows={4}
            className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40 resize-none"
            placeholder="Type here"
          ></textarea>
        </div>

        {/* Hotel Description — (Missing name & onChange FIXED) */}
        <div className="flex flex-col gap-1 max-w-md">
          <label className="text-base font-medium">Hotel Amenities</label>
          <textarea
            name="hotelDescription"
            value={data.hotelDescription}
            onChange={handleChange}
            rows={4}
            className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40 resize-none"
            placeholder="Type here"
          ></textarea>
        </div>

        {/* Price & Rating */}
        <div className="flex items-center gap-5 flex-wrap">
          <div className="flex-1 flex flex-col gap-1 w-32">
            <label className="text-base font-medium">Price</label>
            <input
              type="number"
              name="price"
              value={data.price}
              onChange={handleChange}
              placeholder="0"
              
              className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
              required
            />
          </div>

          <div className="flex-1 flex flex-col gap-1 w-32">
            <label className="text-base font-medium">Rating</label>
            <input
              type="number"
              name="rating"
              value={data.rating}
              onChange={handleChange}
              placeholder="0"
              className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
              required
            />
          </div>
        </div>

        {/* Button */}
        <button className="px-8 py-2.5 bg-indigo-500 text-white font-medium rounded">
          Register Hotels
        </button>
      </form>
    </div>
  );
};

export default RegisterHotel;
