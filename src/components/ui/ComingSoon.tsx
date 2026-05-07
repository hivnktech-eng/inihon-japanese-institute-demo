import React from "react";
import Link from "next/link";
import Container from "../../components/ui/Container";
import Button from "../../components/ui/Button";

const ComingSoonPage = ({ title }: { title: string }) => {
  return (
    <div className="pt-40 pb-24 min-h-screen flex items-center">
      <Container className="text-center">
        <h1 className="text-4xl md:text-6xl font-display font-bold text-primary-900 mb-6">{title}</h1>
        <p className="text-xl text-neutral-600 mb-12 max-w-2xl mx-auto">
          We are currently updating this page with the latest information for the 2026 academic year. Please check back soon or contact our admissions office for immediate assistance.
        </p>
        <Link href="/">
          <Button size="lg">Return to Home</Button>
        </Link>
      </Container>
    </div>
  );
};

export default ComingSoonPage;
