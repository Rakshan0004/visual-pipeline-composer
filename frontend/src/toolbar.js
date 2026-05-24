import { DraggableNode } from './draggableNode';
import './toolbar.css';

export const PipelineToolbar = () => {
    return (
        <div className="toolbar-container">
            <div className="toolbar-brand">
                <h1 className="toolbar-wordmark">VectorShift</h1>
                <p className="toolbar-tagline">pipeline.builder</p>
            </div>

            <div className="toolbar-group">
                <h2 className="toolbar-group-label">I / O</h2>
                <div className="toolbar-items">
                    <DraggableNode type='customInput'  label='Input'  icon='↘' />
                    <DraggableNode type='customOutput' label='Output' icon='↗' />
                </div>
            </div>

            <div className="toolbar-group">
                <h2 className="toolbar-group-label">Processing</h2>
                <div className="toolbar-items">
                    <DraggableNode type='llm'       label='LLM'       icon='◈' />
                    <DraggableNode type='transform' label='Transform'  icon='⇄' />
                    <DraggableNode type='condition' label='Condition'  icon='⑂' />
                    <DraggableNode type='merge'     label='Merge'      icon='⑃' />
                </div>
            </div>

            <div className="toolbar-group">
                <h2 className="toolbar-group-label">Utility</h2>
                <div className="toolbar-items">
                    <DraggableNode type='text' label='Text'  icon='T' />
                    <DraggableNode type='api'  label='API'   icon='⊕' />
                    <DraggableNode type='note' label='Note'  icon='◎' />
                </div>
            </div>
        </div>
    );
};

