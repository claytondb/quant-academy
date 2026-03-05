export function Level1Reading() {
  return (
    <div>
      <div className="page-header">
        <h1>📚 Level 1: Reading Materials</h1>
        <p>Build your probability foundations with this essential text</p>
      </div>

      <div className="card resource-card">
        <div className="resource-icon">📖</div>
        <div className="resource-info">
          <h3>Introduction to Probability (2nd Edition)</h3>
          <p>
            <strong>Authors:</strong> Joseph K. Blitzstein & Jessica Hwang<br />
            <strong>Institution:</strong> Harvard University<br />
            <strong>Focus:</strong> Chapters 1-6 (Probability fundamentals)
          </p>
          <p style={{ marginTop: '1rem' }}>
            This is one of the best introductory probability texts available, and it's free! 
            The authors teach Harvard's famous Stat 110 course, known for its intuitive approach 
            to probability that emphasizes understanding over rote calculation.
          </p>
          <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a 
              href="https://drive.google.com/file/d/1VmkAAGOYCTORq1wxSQqy255qLJjTNvBI/view" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              📄 View PDF (Free)
            </a>
            <a 
              href="https://projects.iq.harvard.edu/stat110/home" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              🎓 Harvard Stat 110 Course
            </a>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <span style={{ fontSize: '1.5rem' }}>📋</span>
          <h2>Chapter Overview</h2>
        </div>
        
        <div className="reading-content">
          <ChapterOverview 
            number={1}
            title="Probability and Counting"
            topics={[
              "Sample spaces and events",
              "Naive definition of probability",
              "Counting principles (multiplication rule)",
              "Permutations and combinations",
              "Birthday problem"
            ]}
          />
          
          <ChapterOverview 
            number={2}
            title="Conditional Probability"
            topics={[
              "Definition of conditional probability",
              "Bayes' theorem",
              "Law of total probability",
              "Independence",
              "Conditional independence"
            ]}
          />
          
          <ChapterOverview 
            number={3}
            title="Random Variables and Their Distributions"
            topics={[
              "Random variables (discrete and continuous)",
              "Probability mass functions (PMF)",
              "Cumulative distribution functions (CDF)",
              "Functions of random variables",
              "Independence of random variables"
            ]}
          />
          
          <ChapterOverview 
            number={4}
            title="Expectation"
            topics={[
              "Definition of expectation",
              "Linearity of expectation",
              "Indicator random variables",
              "Law of the unconscious statistician",
              "Variance and standard deviation"
            ]}
          />
          
          <ChapterOverview 
            number={5}
            title="Continuous Random Variables"
            topics={[
              "Probability density functions (PDF)",
              "Uniform distribution",
              "Normal (Gaussian) distribution",
              "Exponential distribution",
              "Transformations"
            ]}
          />
          
          <ChapterOverview 
            number={6}
            title="Moments"
            topics={[
              "Higher moments",
              "Moment generating functions",
              "Joint distributions",
              "Covariance and correlation",
              "Multinomial distribution"
            ]}
          />
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <span style={{ fontSize: '1.5rem' }}>💡</span>
          <h2>Why This Book?</h2>
        </div>
        <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-muted)', lineHeight: 2 }}>
          <li><strong>Story-based approach:</strong> Concepts are taught through intuitive stories and examples</li>
          <li><strong>Quant finance relevance:</strong> Many examples relate directly to finance and gambling</li>
          <li><strong>Harvard-tested:</strong> Used in one of the most popular statistics courses in the world</li>
          <li><strong>Free and legal:</strong> Authors provide the PDF freely for educational use</li>
          <li><strong>Rich problem sets:</strong> Hundreds of exercises with varying difficulty</li>
        </ul>
      </div>
    </div>
  );
}

interface ChapterOverviewProps {
  number: number;
  title: string;
  topics: string[];
}

function ChapterOverview({ number, title, topics }: ChapterOverviewProps) {
  return (
    <div style={{ 
      background: 'var(--surface-light)', 
      padding: '1rem 1.5rem', 
      borderRadius: '0.75rem',
      borderLeft: '4px solid var(--primary)'
    }}>
      <h4 style={{ marginBottom: '0.75rem' }}>
        Chapter {number}: {title}
      </h4>
      <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-muted)', margin: 0 }}>
        {topics.map((topic, i) => (
          <li key={i} style={{ marginBottom: '0.25rem' }}>{topic}</li>
        ))}
      </ul>
    </div>
  );
}
