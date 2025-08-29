import React from "react";
import { useSEO } from "../../hooks/useSEO";

function BlogPage() {
  useSEO("blog");
  return <div>BlogPage</div>;
}

export default BlogPage;
