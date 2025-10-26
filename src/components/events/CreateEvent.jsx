import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useEventStore } from "../../store/eventStore";
import Header from "../common/Header";
import Input from "../common/Input";
import Button from "../common/Button";
import { FiCalendar, FiClock, FiMapPin, FiImage } from "react-icons/fi";
import "../../styles/CreateEvent.css";

const CreateEvent = () => {
  const navigate = useNavigate();
  const { createEvent, isLoading } = useEventStore();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const onSubmit = async (data) => {
    try {
      const eventData = {
        title: data.title,
        description: data.description,
        date: data.date,
        time: data.time,
        location: data.location,
        category: data.category,
      };

      const event = await createEvent(eventData);

      // Upload image if selected
      if (selectedImage && event._id) {
        const formData = new FormData();
        formData.append("image", selectedImage);
        await eventService.uploadEventImage(event._id, formData);
      }

      navigate("/events");
    } catch (error) {
      console.error("Error creating event:", error);
    }
  };

  return (
    <div className="create-event-container">
      <Header title="Create Event" showBack={true} />

      <form onSubmit={handleSubmit(onSubmit)} className="create-event-form">
        <div className="image-upload-section">
          <input
            type="file"
            id="event-image"
            accept="image/*"
            onChange={handleImageChange}
            style={{ display: "none" }}
          />
          <label htmlFor="event-image" className="image-upload-label">
            {previewUrl ? (
              <img
                src={previewUrl}
                alt="Event preview"
                className="image-preview"
              />
            ) : (
              <div className="image-upload-placeholder">
                <FiImage size={48} />
                <p>Add Event Photo</p>
              </div>
            )}
          </label>
        </div>

        <Input
          label="Event Title"
          placeholder="Enter event title"
          {...register("title", { required: "Event title is required" })}
          error={errors.title?.message}
          required
        />

        <div className="form-group">
          <label className="input-label">Description</label>
          <textarea
            placeholder="Describe your event..."
            className="textarea"
            rows={4}
            {...register("description", {
              required: "Description is required",
            })}
          />
          {errors.description && (
            <span className="error-message">{errors.description.message}</span>
          )}
        </div>

        <Input
          label="Date"
          type="date"
          icon={<FiCalendar />}
          {...register("date", { required: "Date is required" })}
          error={errors.date?.message}
          required
        />

        <Input
          label="Time"
          type="time"
          icon={<FiClock />}
          {...register("time", { required: "Time is required" })}
          error={errors.time?.message}
          required
        />

        <Input
          label="Location"
          placeholder="Enter event location"
          icon={<FiMapPin />}
          {...register("location", { required: "Location is required" })}
          error={errors.location?.message}
          required
        />

        <div className="form-group">
          <label className="input-label">Category</label>
          <select
            className="select"
            {...register("category", { required: "Category is required" })}
          >
            <option value="">Select category</option>
            <option value="social">Social</option>
            <option value="sports">Sports</option>
            <option value="education">Education</option>
            <option value="entertainment">Entertainment</option>
            <option value="business">Business</option>
            <option value="other">Other</option>
          </select>
          {errors.category && (
            <span className="error-message">{errors.category.message}</span>
          )}
        </div>

        <Button type="submit" fullWidth disabled={isLoading}>
          {isLoading ? "Creating..." : "Create Event"}
        </Button>
      </form>
    </div>
  );
};

export default CreateEvent;
