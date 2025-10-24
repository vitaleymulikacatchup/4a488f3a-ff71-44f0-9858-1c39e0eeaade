"use client";

import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import SplitAbout from '@/components/sections/about/SplitAbout';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import TeamCardTwo from '@/components/sections/team/TeamCardTwo';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import ContactCenterForm from '@/components/sections/contact/ContactCenterForm';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { Award, Target, GraduationCap, Building2, Building, Users, BookOpen, CreditCard, Star, Linkedin } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          brandName="Techno Main"
          button={{
            text: "Apply Now",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplit
          title="Excellence in Technical Education"
          description="Join Techno Main College and unlock your potential in engineering, technology, and business. Where innovation meets education."
          tag="Est. 1995"
          tagIcon={Award}
          buttons={[
            {
              text: "Apply Now",
              href: "contact"
            },
            {
              text: "Explore Programs",
              href: "programs"
            }
          ]}
          imageSrc="https://images.pexels.com/photos/7972342/pexels-photo-7972342.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Students at Techno Main College campus"
          imagePosition="right"
        />
      </div>

      <div id="about" data-section="about">
        <SplitAbout
          title="About Techno Main College"
          description="For over 25 years, we have been at the forefront of technical education, preparing students for successful careers in engineering, technology, and business."
          tag="Our Mission"
          tagIcon={Target}
          bulletPoints={[
            {
              title: "Academic Excellence",
              description: "Top-tier faculty and cutting-edge curriculum designed for industry relevance",
              icon: GraduationCap
            },
            {
              title: "Industry Partnerships",
              description: "Strong connections with leading companies for internships and placements",
              icon: Building2
            },
            {
              title: "Modern Infrastructure",
              description: "State-of-the-art labs, libraries, and facilities for comprehensive learning",
              icon: Building
            },
            {
              title: "Student Support",
              description: "Dedicated counseling and career guidance for every student's success",
              icon: Users
            }
          ]}
          imageSrc="https://images.pexels.com/photos/207684/pexels-photo-207684.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Techno Main College campus building"
          imagePosition="right"
        />
      </div>

      <div id="programs" data-section="programs">
        <FeatureCardThree
          title="Our Academic Programs"
          description="Choose from our comprehensive range of undergraduate and postgraduate programs designed to meet industry demands"
          tag="Programs"
          tagIcon={BookOpen}
          features={[
            {
              id: "01",
              title: "Engineering & Technology",
              description: "Computer Science, Electronics, Mechanical, and Civil Engineering programs with hands-on learning",
              imageSrc: "https://images.pexels.com/photos/9242834/pexels-photo-9242834.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Engineering laboratory"
            },
            {
              id: "02",
              title: "Computer Applications",
              description: "BCA, MCA, and specialized courses in software development, data science, and AI",
              imageSrc: "https://images.pexels.com/photos/7743253/pexels-photo-7743253.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Computer science classroom"
            },
            {
              id: "03",
              title: "Business Management",
              description: "MBA and BBA programs focusing on modern business practices and entrepreneurship",
              imageSrc: "https://images.pexels.com/photos/6517328/pexels-photo-6517328.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Business management classroom"
            }
          ]}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardThree
          title="Course Fees Structure"
          description="Affordable education with flexible payment options and scholarship opportunities"
          tag="Fees"
          tagIcon={CreditCard}
          plans={[
            {
              id: "undergraduate",
              price: "₹45,000/year",
              name: "Undergraduate Programs",
              buttons: [
                {
                  text: "Apply Now",
                  href: "contact"
                },
                {
                  text: "View Details",
                  href: "programs"
                }
              ],
              features: [
                "All engineering branches",
                "Computer applications",
                "Library and lab access",
                "Placement assistance",
                "Industry exposure"
              ]
            },
            {
              id: "postgraduate",
              badge: "Most Popular",
              badgeIcon: Star,
              price: "₹65,000/year",
              name: "Postgraduate Programs",
              buttons: [
                {
                  text: "Apply Now",
                  href: "contact"
                },
                {
                  text: "View Details",
                  href: "programs"
                }
              ],
              features: [
                "MBA and MCA programs",
                "Research opportunities",
                "Industry internships",
                "Premium placement support",
                "International exposure"
              ]
            }
          ]}
        />
      </div>

      <div id="faculty" data-section="faculty">
        <TeamCardTwo
          title="Our Distinguished Faculty"
          description="Learn from experienced professors and industry experts committed to your academic success"
          tag="Faculty"
          tagIcon={Users}
          members={[
            {
              id: "1",
              name: "Dr. Rajesh Kumar",
              role: "Dean Engineering",
              description: "Ph.D in Computer Science with 20+ years of academic and industry experience",
              imageSrc: "https://images.pexels.com/photos/1438081/pexels-photo-1438081.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Dr. Rajesh Kumar",
              socialLinks: [
                {
                  icon: Linkedin,
                  url: "https://linkedin.com"
                }
              ]
            },
            {
              id: "2",
              name: "Prof. Priya Sharma",
              role: "Head of Computer Science",
              description: "Expert in AI and Machine Learning with numerous publications and research projects",
              imageSrc: "https://images.pexels.com/photos/7012271/pexels-photo-7012271.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Prof. Priya Sharma",
              socialLinks: [
                {
                  icon: Linkedin,
                  url: "https://linkedin.com"
                }
              ]
            },
            {
              id: "3",
              name: "Dr. Amit Singh",
              role: "Professor Business Management",
              description: "MBA from IIM with extensive corporate experience and entrepreneurship focus",
              imageSrc: "https://images.pexels.com/photos/6326042/pexels-photo-6326042.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Dr. Amit Singh",
              socialLinks: [
                {
                  icon: Linkedin,
                  url: "https://linkedin.com"
                }
              ]
            },
            {
              id: "4",
              name: "Prof. Sunita Gupta",
              role: "Head of Mathematics",
              description: "Ph.D in Applied Mathematics, specializing in engineering mathematics and statistics",
              imageSrc: "https://images.pexels.com/photos/6325947/pexels-photo-6325947.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Prof. Sunita Gupta",
              socialLinks: [
                {
                  icon: Linkedin,
                  url: "https://linkedin.com"
                }
              ]
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="What Our Students Say"
          description="Hear from our graduates who have gone on to successful careers in top companies"
          tag="Success Stories"
          tagIcon={Star}
          testimonials={[
            {
              id: "1",
              name: "Arjun Patel",
              role: "Software Engineer",
              company: "Google India",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/1438081/pexels-photo-1438081.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Arjun Patel"
            },
            {
              id: "2",
              name: "Sneha Reddy",
              role: "Data Scientist",
              company: "Microsoft",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/3768126/pexels-photo-3768126.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Sneha Reddy"
            },
            {
              id: "3",
              name: "Vikash Sharma",
              role: "Business Analyst",
              company: "Deloitte",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/733856/pexels-photo-733856.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Vikash Sharma"
            },
            {
              id: "4",
              name: "Riya Jain",
              role: "Product Manager",
              company: "Amazon",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/1139319/pexels-photo-1139319.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Riya Jain"
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenterForm
          title="Ready to Start Your Journey?"
          description="Get in touch with us to learn more about admissions, programs, and campus life at Techno Main College"
          inputs={[
            {
              name: "name",
              type: "text",
              placeholder: "Full Name",
              required: true
            },
            {
              name: "email",
              type: "email",
              placeholder: "Email Address",
              required: true
            },
            {
              name: "phone",
              type: "tel",
              placeholder: "Phone Number",
              required: true
            },
            {
              name: "program",
              type: "text",
              placeholder: "Program of Interest",
              required: false
            }
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us about your academic goals and any questions you have...",
            rows: 4,
            required: false
          }}
          buttonText="Submit Application"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="Techno Main"
          columns={[
            {
              items: [
                {
                  label: "About Us",
                  href: "about"
                },
                {
                  label: "Programs",
                  href: "programs"
                },
                {
                  label: "Faculty",
                  href: "faculty"
                },
                {
                  label: "Campus Life",
                  href: "about"
                }
              ]
            },
            {
              items: [
                {
                  label: "Admissions",
                  href: "contact"
                },
                {
                  label: "Fees Structure",
                  href: "pricing"
                },
                {
                  label: "Scholarships",
                  href: "pricing"
                },
                {
                  label: "Contact Us",
                  href: "contact"
                }
              ]
            },
            {
              items: [
                {
                  label: "Student Portal",
                  href: "https://portal.technomain.edu"
                },
                {
                  label: "Library",
                  href: "https://library.technomain.edu"
                },
                {
                  label: "Alumni",
                  href: "testimonials"
                },
                {
                  label: "Careers",
                  href: "https://careers.technomain.edu"
                }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}