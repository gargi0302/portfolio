import type { ProjectCover as CoverSpec, ProjectLinks } from '../data/projects';
import { ChipStack } from './Chip';
import { Sticker } from './Sticker';
import { cx, toneBg } from './style';
import './ProjectCover.css';

interface Props {
  name: string;
  cover: CoverSpec;
  links: ProjectLinks;
}

/** Case-study header: name, tagline, stack chips and the "being added" note. */
export function ProjectCover({ name, cover, links }: Props) {
  const dark = cover.tone === 'dark';
  const bg = cover.tone === 'dark' ? undefined : { background: toneBg(cover.tone) };
  return (
    <div className={cx('cover', !dark && 'lite')} style={bg}>
      {cover.sticker && <Sticker {...cover.sticker} />}
      <div>
        <h1>{name}</h1>
        <p className="tl">{cover.tagline}</p>
      </div>
      <div>
        <ChipStack items={cover.stack} />
        <p className="lk">
          {cover.note}
          {/* Hook: once links exist in src/data/projects.ts they appear here. */}
          {links.github && (
            <>
              {' '}
              <a href={links.github} target="_blank" rel="noopener">
                GitHub
              </a>
            </>
          )}
          {links.demo && (
            <>
              {' '}
              <a href={links.demo} target="_blank" rel="noopener">
                Live demo
              </a>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
