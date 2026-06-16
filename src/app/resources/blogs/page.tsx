import Container from '@/components/Container/Container';
import IndustryBanner from '@/components/IndustryBanner/IndustryBanner';
import IndustryCTA from '@/components/IndustryCTA/IndustryCTA';
import IndustryInsights from '@/components/IndustryInsights/IndustryInsights';
import { fetchBlogArticles } from '@/services/blogs.service';

export const metadata = {
    title: 'Blogs | Garnet',
    description: 'Explore the latest insights, trends, and expert opinions on identity security and converged identity platforms.',
};

const BlogsPage = async () => {
    const blogsData = await fetchBlogArticles();

    console.log("---------------------------------------->",blogsData)

    return (
        <main className="bg-white min-h-screen">
            <IndustryBanner
                image="/about-us/banner-image.jpg"
                title="Rethinking Identity Security in Fragmented Enterprise Environments"
                subtitle="Let's Discuss Your Identity Needs Our experts are on standby to discuss your identity security goals, strategic alliances, and support needs."
                description2="Share details about your requirements, and we'll connect you with a specialized expert."
                hideButton={true}
                alt="Blogs Banner"
            />
            <section className="bg-white lg:-mt-10 relative z-10">
                <Container withGrid noPadding pb>
                    <IndustryInsights
                        title="Recent Blogs"
                        articles={blogsData}
                        pt={false}
                        pb={false}
                        showTag={false}
                        hideViewMore={true}
                    />
                </Container>
            </section>
            <Container withGrid noPadding pt>
                <IndustryCTA
                    backgroundImage="/home/jumbotron.webp"
                    title="Join the Conversation"
                    subtitle="Follow Garnet for the latest insights on identity security, product updates, and industry trends."
                    pt={false}
                />
            </Container>
        </main >
    );
};

export default BlogsPage;
