import React, { useState } from '../lb/react';
import { groups, topics } from './catalog';
import { Paragraph } from './Topic';

export function Home() {
    const { NavBar, SearchField, GroupHeader, InsetGroup, Row, IconTile, useNavigation } = window.LBKit;
    const navigation = useNavigation();
    const [search, setSearch] = useState('');
    const query = search.trim().toLowerCase();
    const found = topics.filter((topic) => `${topic.title} ${topic.summary}`.toLowerCase().includes(query));

    return (
        <div className="topic">
            <div className="topic-body">
                <div className="topic-inset">
                    <NavBar title="App Guide" largeTitle />
                </div>
                <div className="topic-inset">
                    <SearchField placeholder="Search" onChange={(event) => setSearch(event.target.value)} />
                </div>

                {groups.map((group) => {
                    const inGroup = found.filter((topic) => topic.group === group.id);

                    if (inGroup.length === 0) return null;

                    return (
                        <React.Fragment key={group.id}>
                            <GroupHeader>{group.title}</GroupHeader>
                            <InsetGroup>
                                {inGroup.map((topic) => (
                                    <Row key={topic.id} onClick={() => navigation.push(topic.id)}>
                                        <Row.Leading>
                                            <IconTile icon={<topic.icon />} color={topic.color} />
                                        </Row.Leading>
                                        <Row.Content>
                                            <Row.Title>{topic.title}</Row.Title>
                                            {query && <Row.Subtitle>{topic.summary}</Row.Subtitle>}
                                        </Row.Content>
                                        <Row.Trailing>
                                            <Row.Chevron />
                                        </Row.Trailing>
                                    </Row>
                                ))}
                            </InsetGroup>
                        </React.Fragment>
                    );
                })}

                {found.length === 0 && <Paragraph>No topic matches “{search}”.</Paragraph>}
                {found.length > 0 && !query && <Paragraph>Every page has a live demo and the code behind it. The source is in ui/src/guide.</Paragraph>}
            </div>
        </div>
    );
}
