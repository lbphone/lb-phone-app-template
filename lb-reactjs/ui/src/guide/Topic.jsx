import React from '../lb/react';

export function Topic({ title, intro, children }) {
    const { NavBar } = window.LBKit;

    return (
        <div className="topic">
            <NavBar title={title} />
            <div className="topic-body">
                {intro && <Paragraph>{intro}</Paragraph>}
                {children}
            </div>
        </div>
    );
}

export function Paragraph({ children }) {
    const { Text } = window.LBKit;

    return (
        <div className="topic-text">
            <Text variant="description">{children}</Text>
        </div>
    );
}

export function Code({ children }) {
    return <pre className="topic-code">{children.trim()}</pre>;
}

export function Section({ title, children }) {
    const { GroupHeader, InsetGroup } = window.LBKit;

    return (
        <>
            <GroupHeader>{title}</GroupHeader>
            <InsetGroup>{children}</InsetGroup>
        </>
    );
}

export function ActionRow({ title, subtitle, value, tone, onClick }) {
    const { Row } = window.LBKit;

    return (
        <Row onClick={onClick}>
            <Row.Content>
                <Row.Title tone={tone ?? 'blue'}>{title}</Row.Title>
                {subtitle && <Row.Subtitle>{subtitle}</Row.Subtitle>}
            </Row.Content>
            {value !== undefined && (
                <Row.Trailing>
                    <Row.Value>{value}</Row.Value>
                </Row.Trailing>
            )}
        </Row>
    );
}

export function InfoRow({ title, subtitle, value, children }) {
    const { Row } = window.LBKit;

    return (
        <Row>
            <Row.Content>
                <Row.Title>{title}</Row.Title>
                {subtitle && <Row.Subtitle>{subtitle}</Row.Subtitle>}
            </Row.Content>
            <Row.Trailing>
                {value !== undefined && <Row.Value>{value}</Row.Value>}
                {children}
            </Row.Trailing>
        </Row>
    );
}

export function ButtonRow({ children }) {
    return <div className="topic-buttons">{children}</div>;
}

export const say = (title, description) => components.setPopUp({ title, description, buttons: [{ title: 'OK', bold: true }] });
