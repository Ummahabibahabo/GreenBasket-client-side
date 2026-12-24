"use server";

export const uploadImage = async (formData: FormData) => {
  const image = formData.get("image") as File

  const imageData = new FormData();
  imageData.append("image", image);

  const response = await fetch(
    `https://api.imgbb.com/1/upload?key=${process.env.IMGBB_API_KEY}`,
    {
      method: "POST",
      body: imageData,
    }
  );

  const result = await response.json();

  console.log("ImgBB Response:", result);

  if (!result.success) {
    return {
      success: false,
      message: result.error.message,
    };
  }

  return {
    success: true,
    url: result.data.url,
  };
};                                                                                                                  