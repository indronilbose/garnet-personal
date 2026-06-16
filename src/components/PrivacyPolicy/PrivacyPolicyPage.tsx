
import Container from "@/components/Container/Container";
import Head from "next/head";
import ObfuscatedMail from "../ObfuscatedMail";

type Props = {};

const PrivacyPolicyPage = (props: Props) => {
  return (
    <section>
      <Container>
        <Head>
          <title>Privacy Policy - Assimilate Technologies Pvt. Ltd.</title>
        </Head>
        <div className="p-8 shadow-md rounded-lg">
          <h1 className="text-3xl font-bold mb-6 text-paragraph">Privacy Policy</h1>
          <p className="text-white font-extralight tracking-wide mb-4">Last updated: 13th Aug 2023</p>
          <p className="text-white font-extralight tracking-wide mb-4">
            Assimilate Technologies Pvt. Ltd. (&quot;us&quot;, &quot;we&quot;, or &quot;our&quot;) values your
            privacy. This policy outlines how we collect, use, and protect the
            information you provide during your interaction with us through our
            website and advertising campaigns on various platforms.
          </p>
          <h2 className="text-2xl font-bold mt-6 mb-4 text-paragraph">
            Information Collection and Use
          </h2>
          <p className="text-white font-extralight tracking-wide mb-4">
            When you engage with our advertisements on platforms like Facebook
            and LinkedIn, we may collect certain personally identifiable
            information to effectively respond to your inquiries or provide you
            with relevant information. This information may include your name,
            email address, and phone number (&quot;Personal Information&quot;).
          </p>
          <h2 className="text-2xl font-bold mt-6 mb-4 text-paragraph">
            How We Use Your Information
          </h2>
          <p className="text-white font-extralight tracking-wide mb-4">
            The Personal Information you provide helps us tailor our responses
            and provide you with accurate information about Assimilate
            Technologies. We may also use your information to follow up on your
            inquiries and keep you updated about our products, services, and
            relevant offerings.
          </p>
          <h2 className="text-2xl font-bold mt-6 mb-4 text-paragraph">Third-Party Services</h2>
          <p className="text-white font-extralight tracking-wide mb-4">
            Please note that when you interact with our advertisements on
            third-party platforms, such as Facebook and LinkedIn, those
            platforms may also collect your information in accordance with their
            respective privacy policies. We recommend reviewing the privacy
            policies of these platforms for more information on their data
            collection practices.
          </p>
          <h2 className="text-2xl font-bold mt-6 mb-4 text-paragraph">Your Choices</h2>
          <p className="text-white font-extralight tracking-wide mb-4">
            You have the option to control the information you share with us
            when engaging with our advertisements. You can adjust your privacy
            settings on the respective platforms to manage the information you
            provide and how it is used for advertising purposes.
          </p>
          <h2 className="text-2xl font-bold mt-6 mb-4 text-paragraph">Security</h2>
          <p className="text-white font-extralight tracking-wide mb-4">
            We take the security of your Personal Information seriously. While
            we strive to protect your data, no method of transmission over the
            internet is completely secure. We employ commercially acceptable
            measures to safeguard your information, but we cannot guarantee its
            absolute security.
          </p>
          <h2 className="text-2xl font-bold mt-6 mb-4 text-paragraph">
            Changes to This Privacy Policy
          </h2>
          <p className="text-white font-extralight tracking-wide mb-4">
            This Privacy Policy is effective as of 13th Aug 2023 and will remain
            in effect except with respect to any changes in its provisions in
            the future, which will be in effect immediately after being posted
            on this page. We reserve the right to update or modify our Privacy
            Policy, and your continued engagement with our advertisements after
            any modifications constitutes your acceptance of those changes.
          </p>
          <h2 className="text-2xl font-bold mt-6 mb-4 text-paragraph">Contact Us</h2>
          <p className="text-white font-extralight tracking-wide mb-4">
            If you have any questions about this Privacy Policy or how your data
            is handled, please contact us at{" "}
            <ObfuscatedMail email="info@assimilatetechnologies.com" className="text-blue-600" />
            .
          </p>
        </div>
      </Container>
    </section>
  );
};

export default PrivacyPolicyPage;
