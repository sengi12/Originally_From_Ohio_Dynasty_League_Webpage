import { redirect } from '@sveltejs/kit';

// the blog editor is the static page /static/admin/index.html (see BLOG.md), this makes /admin work as well
export function GET() {
    redirect(307, '/admin/index.html');
}
