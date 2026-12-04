import { registerHooks } from 'node:module';

const workflowStub = 'data:text/javascript,export%20class%20WorkflowEntrypoint%20%7B%7D';

export async function importApmsWorker() {
    // These Node fixtures supply a mock database and workflow binding. Only the
    // platform base class itself needs a substitute while loading the real Worker.
    const loader = registerHooks({
        resolve(specifier, context, nextResolve) {
            if (specifier === 'cloudflare:workers') {
                return { url: workflowStub, shortCircuit: true };
            }
            return nextResolve(specifier, context);
        }
    });
    try {
        return await import('../../apmath/worker-backup/worker/index.js');
    } finally {
        loader.deregister();
    }
}
