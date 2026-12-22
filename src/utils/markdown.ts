export const MarkdownUtils = {
	formatPostHeader(postData: {
		title: string;
		subreddit: string;
		date: string;
		author: string;
		score: string;
	}) {
		let markdown = `# ${postData.title}\n\n`;
		markdown += `**Date:** ${postData.date}\n`;
		markdown += `**Subreddit:** r/${postData.subreddit}\n`;
		markdown += `**Author:** u/${postData.author}\n`;
		markdown += `**Score:** ${postData.score}\n\n`;
		return markdown;
	},
	formatComment(commentData: {
		author: string;
		score: string;
		content: string;
		depth: number;
		datetime: string;
	}) {
		const { author, score, content, depth, datetime } = commentData;
		const indent = "  ".repeat(depth * 2);
		let markdown = `${indent}- **u/${author}** (*${score} points*):\n`;
		markdown += `${indent}  ${datetime}\n`;
		markdown += `${indent}  > ${content.replace(/\n/g, `\n${indent}  > `)}\n\n`;
		return markdown;
	},
};
