'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowDownCircle } from 'lucide-react';

import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { fadeIn, staggerContainer } from '../../lib/motion';

export default function AboutPage() {
	return (
		<div className="py-16 md:py-24">
			<div className="container">
				<motion.div
					variants={staggerContainer()}
					initial="hidden"
					animate="show"
					className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
				>
					<motion.div variants={fadeIn('right', 0.3)} className="space-y-6">
						<h1 className="text-4xl font-bold">About Me</h1>
						<p className="text-lg text-muted-foreground">
						AI/ML & Full-Stack Engineer specializing in Generative AI, machine learning models, and end-to-end web applications. I build intelligent solutions from custom LLMs and chatbots to production-ready systems with React, Node.js, Python, and AWS deployment.
Successfully contributed to Chatley.ai, Voxr.ai, and Kadastra.ai - turning complex AI concepts into scalable, automated business solutions using n8n, Make.com, and modern DevOps practices.
Ready to transform your ideas into intelligent systems? Let's build something remarkable.
						</p>
						{/* <div className="space-y-4">
							<h2 className="text-2xl font-semibold">My Journey</h2>
							<p className="text-muted-foreground">
								Throughout my academic career, I've been involved in various projects that have
								helped me develop practical skills and theoretical knowledge. I believe in
								continuous learning and staying updated with the latest technological advancements.
							</p>
						</div> */}
						<Button className="mt-6" asChild>
							<a href="/cv/Usama-resume.pdf" download>
								Download CV <ArrowDownCircle className="ml-2 h-4 w-4" />
							</a>
						</Button>
					</motion.div>

					<motion.div variants={fadeIn('left', 0.3)} className="relative h-[500px]">
						<Image
							src="Engineering_Student_Portfolio/images/My_image.png"
							alt="Professional photo"
							fill
							className="object-cover rounded-lg"
							sizes="(max-width: 768px) 100vw, 50vw"
						/>
					</motion.div>
				</motion.div>

				{/* Info cards removed per request */}
			</div>
		</div>
	);
}