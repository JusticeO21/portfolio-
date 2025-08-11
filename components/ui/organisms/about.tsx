import React from 'react'
import { ThemeControls, Profile, Resume, Map } from "@/components/ui";
import { ProfileBanner } from './profile-banner';

export const About = () => {
  return (
    <div className="grid  grid-cols-[1.3fr_1.7fr] gap-8">
      <Profile />
      <div className="grid grid-cols-1 gap-8">
        <ProfileBanner />
        <div className="grid grid-cols-[1.3fr_1.7fr] gap-8">
          <div className="w-full h-full relative flex justify-center items-center">
            <Map location="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d253609.5342256894!2d-1.9279789880423248!3d6.690328421737136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdb93e59a4e4c49%3A0x829c711d7b65e682!2sKumasi!5e0!3m2!1sen!2sgh!4v1754927776166!5m2!1sen!2sgh&zoom=15&scrollwheel=0&disableDefaultUI=1&gestureHandling=none" />
          </div>
          <div className="grid grid-cols-1 gap-8">
            <Resume />
            <ThemeControls />
          </div>
        </div>
      </div>
    </div>
  );
}

