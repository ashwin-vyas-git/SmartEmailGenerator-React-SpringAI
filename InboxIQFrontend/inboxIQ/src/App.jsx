import { Container, Row, Col, Form, Button, Spinner } from 'react-bootstrap';
import { useState } from 'react';
import axios from 'axios';

function App() {
  const [content, setEmailContent] = useState('');
  const [tone, setTone] = useState('');
  const [generateEmail, setGenerateEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!content) return;

    setLoading(true);

    try {
        const response = await axios.post("http://localhost:8080/api/email/generate",{
          content , tone
        });
        setGenerateEmail(typeof response.data === 'string' ? response.data : JSON.stringify(response.data))
    } catch (error) { }
      finally{
        setLoading(false)
      }

    // // Simulate reply generation (replace with actual logic/API call)
    // setTimeout(() => {
    //   const reply = `This is a ${tone || 'neutral'} reply to:\n\n${emailContent}`;
    //   setGenerateEmail(reply);
    //   setLoading(false);
    // }, 2000);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateEmail);
  };

  return (
    <Container className="mt-5">
      <Row className="justify-content-md-center">
        <Col md={8}>
          <h3>Email Reply Generator</h3>
          <Form>
            <Form.Group className="mb-3" controlId="content">
              <Form.Control
                as="textarea"
                rows={6}
                value={content}
                onChange={(e) => setEmailContent(e.target.value)}
                placeholder="Paste the email content here..."
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="tone">
              <Form.Label>Tone (Optional)</Form.Label>
              <Form.Select value={tone} onChange={(e) => setTone(e.target.value)}>
                <option value="">Select tone</option>
                <option value="formal">Formal</option>
                <option value="friendly">Friendly</option>
                <option value="professional">Professional</option>
              </Form.Select>
            </Form.Group>

            <Button variant="primary" onClick={handleGenerate} disabled={!content || loading}>
              {loading ? (
                <>
                  <Spinner animation="border" size="sm" className="me-2" />
                  Generating...
                </>
              ) : (
                'GENERATE REPLY'
              )}
            </Button>
          </Form>

          {generateEmail && (
            <Form.Group className="mt-4" controlId="generatedEmail">
              <Form.Control
                as="textarea"
                rows={6}
                value={generateEmail}
                readOnly
              />
              <Button variant="secondary" className="mt-2" onClick={handleCopy}>
                Copy
              </Button>
            </Form.Group>
          )}
        </Col>
      </Row>
    </Container>
  );
}

export default App;