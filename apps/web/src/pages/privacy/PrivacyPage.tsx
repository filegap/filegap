import { Card } from '../../components/ui/Card';
import { ToolLayout } from '../../components/layout/ToolLayout';

export function PrivacyPage() {
  return (
    <ToolLayout
      title='Privacy & Security'
      description='Your files never leave your device. Period.'
      metaTitle='Privacy & Security | Filegap'
      metaDescription='Your files never leave your device. Filegap processes PDFs locally with no uploads and no server-side file inspection.'
      heroVariant='brand'
    >
      <Card>
        <div className='space-y-6 text-sm leading-relaxed text-ui-muted'>
          <p>Last updated: December 24, 2026.</p>

          <section className='space-y-2'>
            <p className='text-ui-text'>
              Your browser processes PDFs directly on your device. Filegap has no server for PDF processing.
            </p>
          </section>

          <section className='space-y-2'>
            <h2 className='font-heading text-lg font-semibold text-ui-text'>Instant proof</h2>
            <ul className='list-disc space-y-1 pl-5'>
              <li>Runs entirely in your browser</li>
              <li>No file uploads to any server</li>
              <li>Works even without internet</li>
              <li>No tracking of your documents</li>
            </ul>
            <p>Once the tool and its required resources have loaded, you can disconnect and still process and download your files.</p>
          </section>

          <section className='space-y-2'>
            <h2 className='font-heading text-lg font-semibold text-ui-text'>How processing works</h2>
            <ul className='list-disc space-y-1 pl-5'>
              <li>PDF processing happens locally on your device.</li>
              <li>Your files are never uploaded.</li>
              <li>Your files are never stored by Filegap.</li>
              <li>Your files are never inspected by Filegap.</li>
            </ul>
          </section>

          <section className='space-y-2'>
            <h2 className='font-heading text-lg font-semibold text-ui-text'>Analytics</h2>
            <p>
              We use <a href="https://simpleanalytics.com">Simple Analytics</a> to count page views,
              tool usage and clicks on download and support links. Analytics requests may occur while
              you work on a PDF. Processing and downloading your files work without analytics.
            </p>
            <p>
              When your browser signals Do Not Track or Global Privacy Control, we skip loading the analytics script.
              Otherwise, all nine tools report when an operation starts, succeeds or fails and when
              you request a download. Filegap sends only the event name. A batch counts as one request.
              We cannot tell whether you saved the result.
            </p>
            <p>
              We disable optional metrics such as scroll depth and time on page. Requests can still
              include the page path, browser, operating system, timestamp and an ID for each event.
              Filegap adds no user identifier, document details, form input or error messages. We do not build user profiles.
            </p>
            <p>What we do not collect through analytics:</p>
            <ul className='list-disc space-y-1 pl-5'>
              <li>No persistent user identifiers</li>
              <li>No profiling</li>
              <li>No fingerprinting</li>
              <li>No cross-site tracking</li>
              <li>No file content tracking</li>
              <li>No file names, file paths, or page order</li>
              <li>
                No IP-based user tracking (and where IP data is technically handled by
                infrastructure, it is not used to identify users)
              </li>
            </ul>
            <p>All PDF processing remains local on your device with no uploads.</p>
          </section>

          <section className='space-y-2'>
            <h2 className='font-heading text-lg font-semibold text-ui-text'>Ads</h2>
            <p>
              Filegap does not profile users for ads. If ads are enabled, they are privacy-first:
              no tracking, no cross-site profiling, and only ethical ad placements.
            </p>
          </section>

          <section className='space-y-2'>
            <h2 className='font-heading text-lg font-semibold text-ui-text'>Open source transparency</h2>
            <p>
              Filegap is open source. You can verify how it works in the codebase and validate our
              privacy claims directly.
            </p>
          </section>

          <section className='space-y-2'>
            <h2 className='font-heading text-lg font-semibold text-ui-text'>Technical details</h2>
            <ul className='list-disc space-y-1 pl-5'>
              <li>Processing runs locally in your browser runtime.</li>
              <li>No network requests are required during PDF processing.</li>
              <li>You can verify network activity in your browser DevTools.</li>
            </ul>
            <p>
              For more context, read about{' '}
              <a href='/local-first-pdf-tools'>local-first PDF tools</a> and why{' '}
              <a href='/why-uploading-pdfs-is-a-privacy-risk'>uploading PDFs can create unnecessary privacy exposure</a>.
            </p>
          </section>

          <section className='space-y-2'>
            <h2 className='font-heading text-lg font-semibold text-ui-text'>In short</h2>
            <ul className='list-disc space-y-1 pl-5'>
              <li>Your files stay on your device</li>
              <li>No documents are uploaded</li>
              <li>Filegap does not store your documents on a server</li>
              <li>Only high-level tool usage is tracked, never your files</li>
            </ul>
          </section>
        </div>
      </Card>
    </ToolLayout>
  );
}
